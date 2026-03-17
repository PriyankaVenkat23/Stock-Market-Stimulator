from django.urls import path
from . import views

urlpatterns = [

path('', views.index, name="index"),

path('login/', views.login, name="login"),
path('signup/', views.signup, name="signup"),
path('home/', views.home, name="home"),

path('buy/', views.buy, name="buy"),
path('sell/', views.sell, name="sell"),

path('live-chart/', views.live_chart, name="live_chart"),

path('trade-summary/', views.trade_summary, name="trade_summary"),

path('profile/', views.profile, name="profile"),

path('dashboard/', views.dashboard, name="dashboard"),

path('leaderboard/', views.leaderboard, name="leaderboard"),

path('news/', views.news, name="news"),

path('settings/', views.settings_page, name="settings"),

]