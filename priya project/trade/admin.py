from django.contrib import admin
from .models import User


class UserAdmin(admin.ModelAdmin):

    # admin table la show agura columns
    list_display = ('name', 'mobile', 'balance', 'total_trades')

    # search option
    search_fields = ('name', 'mobile')

    # filter option
    list_filter = ('balance',)

    # records order
    ordering = ('name',)


admin.site.register(User, UserAdmin)

# Register your models here.
