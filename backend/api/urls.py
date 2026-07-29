from content.views import *
from django.urls import path

urlpatterns = [
    path('register/',Register_view.as_view()),
    path('login/',Lgoin_view),
    path('notes/',createNote_view.as_view()),
    #dynamic routes
    path('notes/<int:pk>/',noteDetails)
]
