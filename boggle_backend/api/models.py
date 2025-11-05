from django.db import models

class Games(models.Model):
    name = models.CharField(max_length=25)
    size = models.IntegerField()
    grid = models.TextField()
    foundwords = models.TextField()

    def __str__(self):
        return f'Name: {self.name} Size: {self.size}'
