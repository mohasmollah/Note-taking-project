from django.db import models
from django.contrib.auth.models import User
# Create your models here.

class NoteModel(models.Model):
    title = models.CharField(max_length=100)
    content = models.TextField()
    owner = models.ForeignKey(User,on_delete=models.CASCADE,related_name='content')
    created_at = models.DateTimeField(auto_now_add=True)
