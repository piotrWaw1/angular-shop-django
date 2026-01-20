from django.contrib.auth.models import User
from django.shortcuts import render
from rest_framework import generics, permissions

from auth.serializers import RegistrationSerializer


# Create your views here.

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    permission_classes = (permissions.AllowAny,)
    serializer_class = RegistrationSerializer