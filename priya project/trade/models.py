from django.db import models

class User(models.Model):

    name = models.CharField(max_length=100)
    mobile = models.CharField(max_length=15, unique=True)
    password = models.CharField(max_length=100)

    balance = models.IntegerField(default=100000)
    total_trades = models.IntegerField(default=0)

    def __str__(self):
        return self.name