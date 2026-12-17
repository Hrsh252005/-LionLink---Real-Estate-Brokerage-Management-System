from rest_framework import serializers
from .models import PageSection, Enquiry

class PageSectionSerializer(serializers.ModelSerializer):
    class Meta:
        model = PageSection
        fields = ['id', 'section_key', 'title', 'subtitle', 'body', 'image_url', 'order']

class EnquirySerializer(serializers.ModelSerializer):
    class Meta:
        model = Enquiry
        fields = ['id', 'name', 'phone', 'email', 'message', 'created_at']  