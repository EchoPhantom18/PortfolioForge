import os
import sys
import json
import tempfile
import unittest
from unittest.mock import patch, MagicMock

import main

class TestResumePortfolioGenerator(unittest.TestCase):

    def setUp(self):
        self.test_dir = tempfile.TemporaryDirectory()
        self.addCleanup(self.test_dir.cleanup)

    # Test Case 1: Missing resume.txt
    def test_missing_resume_file(self):
        non_existent_path = os.path.join(self.test_dir.name, "non_existent_resume.txt")
        with patch("sys.exit") as mock_exit:
            main.validate_and_read_resume(non_existent_path)
            mock_exit.assert_called_once_with(1)

    # Test Case 2: Empty or very short resume (< 50 characters)
    def test_short_resume_file(self):
        short_path = os.path.join(self.test_dir.name, "short_resume.txt")
        with open(short_path, "w", encoding="utf-8") as f:
            f.write("Too short resume")

        with patch("sys.exit") as mock_exit:
            main.validate_and_read_resume(short_path)
            mock_exit.assert_called_once_with(1)

    # Test Case 3: Valid resume file reading
    def test_valid_resume_file_reading(self):
        valid_path = os.path.join(self.test_dir.name, "valid_resume.txt")
        valid_text = "Jane Doe\nSoftware Engineer with over 10 years of building web services and cloud infrastructure."
        with open(valid_path, "w", encoding="utf-8") as f:
            f.write(valid_text)

        result = main.validate_and_read_resume(valid_path)
        self.assertEqual(result, valid_text.strip())

    # Test Case 4: Resume with missing sections (Generates available sections only, no empty headers)
    def test_missing_sections_html_building(self):
        minimal_data = {
            "name": "Jane Developer",
            "headline": "Full Stack Software Engineer",
            "summary": "Building scalable web services.",
            "skills": ["Python", "TypeScript"],
            "education": [],
            "experience": [],
            "projects": [],
            "achievements": [],
            "contact": {"email": "jane@example.com"}
        }
        rendered_html = main.build_portfolio_html(minimal_data, "template.html")

        # Verify present sections
        self.assertIn("Jane Developer", rendered_html)
        self.assertIn("Python", rendered_html)
        self.assertIn("jane@example.com", rendered_html)

        # Verify omitted section headers are NOT rendered
        self.assertNotIn("Work Experience", rendered_html)
        self.assertNotIn("Featured Projects", rendered_html)
        self.assertNotIn("Education", rendered_html)
        self.assertNotIn("Key Achievements", rendered_html)

    # Test Case 5: Missing API key
    def test_missing_api_key(self):
        with patch.dict(os.environ, {"GEMINI_API_KEY": ""}, clear=True):
            with patch("sys.exit") as mock_exit:
                main.check_gemini_api_key()
                mock_exit.assert_called_once_with(1)

    # Test Case 6: API failure (handling exception gracefully)
    @patch("main.GENAI_SDK", "google-genai")
    @patch("google.genai.Client")
    def test_api_failure_handling(self, mock_client_cls):
        mock_client = MagicMock()
        mock_client.models.generate_content.side_effect = Exception("Network timeout connecting to Gemini API")
        mock_client_cls.return_value = mock_client

        with patch("sys.exit") as mock_exit:
            main.call_gemini_api("fake_key", "Valid resume text containing over 50 characters for testing purposes.")
            mock_exit.assert_called_once_with(1)

    # Test Case 7: Invalid JSON response from Gemini
    @patch("main.GENAI_SDK", "google-genai")
    @patch("google.genai.Client")
    def test_invalid_json_response(self, mock_client_cls):
        mock_response = MagicMock()
        mock_response.text = "This is not valid JSON content"
        mock_client = MagicMock()
        mock_client.models.generate_content.return_value = mock_response
        mock_client_cls.return_value = mock_client

        with patch("sys.exit") as mock_exit:
            main.call_gemini_api("fake_key", "Valid resume text containing over 50 characters for testing purposes.")
            mock_exit.assert_called_once_with(1)

if __name__ == "__main__":
    unittest.main()
