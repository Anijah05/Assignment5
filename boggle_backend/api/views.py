from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Games
from .serializer import GamesSerializer
from .randomGen import generate_random_board
import json
import random

@api_view(['GET'])
def get_games(request):
    games = Games.objects.all()
    serializer = GamesSerializer(games, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def get_game(request, pk):
    try:
        game = Games.objects.get(pk=pk)
        serializer = GamesSerializer(game)
        return Response(serializer.data)
    except Games.DoesNotExist:
        return Response({'error': 'Game not found'}, status=404)

@api_view(['GET'])
def create_game(request, size):
    from .randomGen import generate_random_board
    import json, random

    grid = generate_random_board(size)
    name = f"Game_{random.randint(1000,9999)}"
    foundwords = json.dumps([])

    game = Games.objects.create(
        name=name,
        size=size,
        grid=json.dumps(grid),  # Save grid as JSON string
        foundwords=foundwords
    )

    serializer = GamesSerializer(game)
    return Response(serializer.data)
