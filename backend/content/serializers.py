from rest_framework import serializers
from django.contrib.auth.models import User
from django.contrib.auth import authenticate
from django.contrib.auth.hashers import check_password
from .models import NoteModel

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(
        write_only = True,
        required = True
    )
    email = serializers.EmailField(required = True)
    class Meta:
        model = User
        fields = ['username','email','password']
    def create(self, validated_data):
        user = User.objects.create_user(
            email = validated_data['email'],
            username = validated_data['username'],
            password = validated_data['password']
        )
        return user
    def validate(self, data):
        if User.objects.filter(username = data['username']).exists():
            raise serializers.ValidationError('This username is already taken')
        for user in User.objects.all():
            if check_password(data['password'],user.password):
                raise serializers.ValidationError({'password':'This password is already taken'})
        return data
        

class LoginSerializer(serializers.Serializer):
    username = serializers.CharField()
    password = serializers.CharField(write_only = True)
    def validate(self, attrs):
        print("Authenticating:", attrs)

        user = authenticate(username = attrs['username'],password =attrs['password']) 
        if not user :
            raise serializers.ValidationError({
                'message':'this user is not exist'
            })
        attrs['user'] = user
        return attrs
    
class NoteSerializer(serializers.ModelSerializer):
    class Meta:
        model = NoteModel
        fields = '__all__'
        read_only_fields = ['owner']

