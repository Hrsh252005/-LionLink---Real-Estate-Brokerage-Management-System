# backend/apps/web/urls.py
from django.urls import path
from . import views

urlpatterns = [
    path('health', views.health_check, name='api-health'),
    path('public/pages', views.public_pages, name='api-public-pages'),
    path('public/enquiries', views.submit_enquiry, name='api-submit-enquiry'),
]