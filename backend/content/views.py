from .serializers import *
from rest_framework.views import APIView
from rest_framework.decorators import api_view,permission_classes
from rest_framework.authtoken.models import Token
from rest_framework.response import Response
from rest_framework import status 
from rest_framework import permissions
from django.shortcuts import get_object_or_404
#register-class

class Register_view(APIView):
    permission_classes = [permissions.AllowAny]
    def post(self,request):
        serializer = RegisterSerializer(data = request.data)
        if serializer.is_valid():
            user = serializer.save()
            token, _ =Token.objects.get_or_create(user = user)
            return Response({'token':token.key,'username':user.username,'message':'Create Successfully'},status=status.HTTP_201_CREATED)
        return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)


#login-function
@api_view(['POST'])
@permission_classes([permissions.AllowAny])
def Lgoin_view(request):
    if request.method =='POST':
        serializer = LoginSerializer(data = request.data)
        if serializer.is_valid():
            user = serializer.validated_data['user']
            token,_=Token.objects.get_or_create(user = user)
            return Response({'token':token.key,'username':user.username,'message':'Login Successfully'},status=status.HTTP_200_OK)
        return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)

#for note taking --note create
class createNote_view(APIView):
    permission_classes = [permissions.IsAuthenticated]
    def post(self,request):
        serializer = NoteSerializer(data = request.data)
        if serializer.is_valid():
            note = serializer.save(owner = request.user)
            return Response(serializer.data,status=status.HTTP_200_OK)
        return Response({'message':serializer.errors},status=status.HTTP_400_BAD_REQUEST)
    def get(self,request):
        notes = NoteModel.objects.filter(owner=request.user)
        serializer = NoteSerializer(notes,many=True )
        return Response(serializer.data,status=status.HTTP_200_OK)
    
#note details --CURD -fuction
@api_view(['GET','PUT','DELETE'])
@permission_classes([permissions.IsAuthenticated])
def noteDetails(request,pk):
    try :
        note = get_object_or_404(NoteModel,pk=pk,owner = request.user)
    except NoteModel.DoesNotExist:
        return Response({'error':'note not found'},status=status.HTTP_404_NOT_FOUND)

    if request.method =='GET':
        serializer = NoteSerializer(note)
        return Response(serializer.data)
    elif request.method =='PUT':
        serializer = NoteSerializer(note,data = request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)
    elif request.method =='DELETE':
        note.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)