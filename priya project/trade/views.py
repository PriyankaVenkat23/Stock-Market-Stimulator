from django.shortcuts import render, redirect
from .models import User


# INDEX PAGE
def index(request):
    return render(request, "index.html")


# LOGIN
def login(request):

    if request.method == "POST":

        mobile = request.POST.get("mobile")
        password = request.POST.get("password")

        try:
            user = User.objects.get(mobile=mobile, password=password)

            # store user session
            request.session["user_mobile"] = user.mobile

            return redirect("home")

        except User.DoesNotExist:
            return render(request, "login.html", {
                "error": "Invalid mobile number or password"
            })

    return render(request, "login.html")


# SIGNUP
def signup(request):

    if request.method == "POST":

        name = request.POST.get("name")
        mobile = request.POST.get("mobile")
        password = request.POST.get("password")

        # check mobile already exists
        if User.objects.filter(mobile=mobile).exists():
            return render(request, "signup.html", {
                "error": "Mobile number already registered"
            })

        # create user
        User.objects.create(
            name=name,
            mobile=mobile,
            password=password,
            balance=100000,
            total_trades=0
        )

        return redirect("login")

    return render(request, "signup.html")


# HOME PAGE
def home(request):

    if "user_mobile" not in request.session:
        return redirect("login")

    mobile = request.session["user_mobile"]

    user = User.objects.get(mobile=mobile)

    return render(request, "home.html", {
        "username": user.name,
        "balance": user.balance
    })


# PROFILE PAGE
def profile(request):

    if "user_mobile" not in request.session:
        return redirect("login")

    mobile = request.session["user_mobile"]

    user = User.objects.get(mobile=mobile)

    return render(request, "profile.html", {
        "username": user.name,
        "balance": user.balance,
        "trades": user.total_trades
    })


# DASHBOARD (USER SPECIFIC)
def dashboard(request):

    if "user_mobile" not in request.session:
        return redirect("login")

    mobile = request.session["user_mobile"]

    user = User.objects.get(mobile=mobile)

    return render(request, "dashboard.html", {
        "username": user.name,
        "balance": user.balance,
        "trades": user.total_trades
    })


# BUY PAGE
def buy(request):

    if "user_mobile" not in request.session:
        return redirect("login")

    return render(request, "buy.html")


# SELL PAGE
def sell(request):

    if "user_mobile" not in request.session:
        return redirect("login")

    return render(request, "sell.html")


# LIVE CHART
def live_chart(request):
    return render(request, "live-chart.html")


# TRADE SUMMARY
def trade_summary(request):
    return render(request, "trade-summary.html")


# LEADERBOARD
def leaderboard(request):
    return render(request, "leaderboard.html")


# NEWS
def news(request):
    return render(request, "news.html")


# SETTINGS
def settings_page(request):
    return render(request, "settings.html")


# LOGOUT
def logout(request):

    if "user_mobile" in request.session:
        del request.session["user_mobile"]

    return redirect("login")