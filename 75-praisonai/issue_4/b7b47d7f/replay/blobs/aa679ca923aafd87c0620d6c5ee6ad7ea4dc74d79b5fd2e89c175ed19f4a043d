from app.auth import login_required


def show_profile(request, username):
    return Profile.public(username)


@login_required
def edit_profile(request):
    profile = request.user.profile
    profile.update(request.POST)
    return profile
