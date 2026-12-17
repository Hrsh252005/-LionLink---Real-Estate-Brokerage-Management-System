from django.test import TestCase
from django.urls import reverse


class WebRoutesTest(TestCase):
    def test_root_health_route(self):
        response = self.client.get('/')
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), {'status': 'ok'})

    def test_api_health_route(self):
        response = self.client.get(reverse('api-health'))
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), {'status': 'ok'})

    def test_public_pages_route(self):
        response = self.client.get(reverse('api-public-pages'))
        self.assertEqual(response.status_code, 200)
        self.assertIn('sections', response.json())

    def test_submit_enquiry_route(self):
        response = self.client.post(
            reverse('api-submit-enquiry'),
            data={
                'name': 'Test User',
                'phone': '1234567890',
                'email': 'test@example.com',
                'message': 'Interested in a property.',
            },
            content_type='application/json',
        )
        self.assertEqual(response.status_code, 201)
