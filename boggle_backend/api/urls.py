from django.urls import path
from . import views

urlpatterns = [
    path('games/', views.get_games, name='get_games'),
    path('game/<int:pk>', views.get_game, name='get_game'),
    path('game/create/<int:size>', views.create_game, name='create_game'),
]
