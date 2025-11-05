import random
import string

def generate_random_board(size=4):
    """
    Generate a random Boggle board as a 2D list of uppercase letters
    """
    return [[random.choice(string.ascii_uppercase) for _ in range(size)] for _ in range(size)]
