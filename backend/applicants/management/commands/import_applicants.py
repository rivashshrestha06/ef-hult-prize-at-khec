import re
from datetime import datetime

from django.core.management.base import BaseCommand, CommandError
from django.utils import timezone
from openpyxl import load_workbook

from applicants.models import Applicant, Position, PositionPreference


class Command(BaseCommand):
    help = "Import Hult Prize OC applicants from a Google Sheets Excel export."

    # Google Form column headers
    TIMESTAMP = "Timestamp"
    EMAIL = "Email address"
    NAME = "Your Name :"
    PHONE = "Phone Number :"
    LINKEDIN = "LinkedIn Profile URL :"
    DEPARTMENT = "Department :"
    SEMESTER = "Semester :"
    ROLL_NUMBER = "College Roll Number : (eg: 810101)"
    CV = "Your CV :"
    POSITIONS = "Which position are you applying for ?"

    CRITICISM = (
        "How do you handle criticism or feedback about your work?  "
    )
    DISAGREEMENT = (
        "When someone disagrees with your idea, how do you approach the discussion?  "
    )
    PERSONAL_IMPROVEMENT = (
        "What is one personal habit or trait you are actively working to improve, "
        "and what are you doing about it?  "
    )
    HELPING_TEAM_MEMBER = (
        "You have completed your assigned task, but another team member is struggling "
        "and the deadline is approaching. What would you do?   "
    )
    ASSIGNED_ROLE = (
        "You are selected for the team but assigned a role that was not your first "
        "choice. How would you approach the situation?  "
    )
    DISAGREE_DIRECTOR = (
        "If you strongly disagree with an idea proposed by the Campus Director, "
        "what would you do first?  "
    )
    MOTIVATION = (
        "Why are you interested in joining the Organizing Committee for HultPrize "
        "at Khwopa Engineering College 2026/27?"
    )
    EXPERIENCE = (
        "List any relevant experience or skills you possess that would be useful "
        "for the position you're applying for."
    )
    GRAPHICS_PORTFOLIO = (
        "If you have applied for the Graphics Designer position, please provide a "
        "link to your portfolio or Google Drive folder containing samples of your "
        "previous designs."
    )
    PHOTOGRAPHY_PORTFOLIO = (
        "If you have applied for the Photography / Videography position, please "
        "provide a link to your portfolio, Google Drive folder, or relevant work "
        "samples showcasing your content."
    )
    CONTENT_PORTFOLIO = (
        "If you have applied for the Content Creator position, please provide a "
        "link to your portfolio, Google Drive folder, or relevant work samples "
        "showcasing your content."
    )
    AVAILABILITY = "Are you available to commit consistent time throughout the Hult Prize program?"
    IMPACT = "How do you think Hult Prize can impact students at Khwopa Engineering College?"
    IMPROVEMENTS = (
        "What key areas do you think we should improve this time, particularly based "
        "on shortcomings or challenges we may have faced in previous years? Please "
        "share any suggestions or feedback that could help us execute our programs "
        "more effectively.  "
    )
    QUESTIONS = "Do you have any questions or suggestions for us?  "

    def add_arguments(self, parser):
        parser.add_argument(
            "file",
            help="Path to the exported Google Sheets .xlsx file",
        )

    def handle(self, *args, **options):
        file_path = options["file"]

        try:
            workbook = load_workbook(
                filename=file_path,
                read_only=True,
                data_only=True,
            )
        except FileNotFoundError:
            raise CommandError(f"File not found: {file_path}")
        except Exception as exc:
            raise CommandError(f"Could not open Excel file: {exc}")

        worksheet = workbook.active

        rows = worksheet.iter_rows(values_only=True)

        try:
            headers = next(rows)
        except StopIteration:
            raise CommandError("The spreadsheet is empty.")

        headers = [self.clean_header(header) for header in headers]

        header_map = {
            header: index
            for index, header in enumerate(headers)
            if header
        }

        required_headers = [
            self.TIMESTAMP,
            self.EMAIL,
            self.NAME,
            self.POSITIONS,
        ]

        missing_headers = [
            header
            for header in required_headers
            if self.clean_header(header) not in header_map
        ]

        if missing_headers:
            raise CommandError(
                "Missing required columns:\n- "
                + "\n- ".join(missing_headers)
            )

        imported = 0
        updated = 0
        skipped = 0

        for row_number, row in enumerate(rows, start=2):
            if not any(value not in (None, "") for value in row):
                continue

            data = self.row_to_dict(row, headers)

            email = self.get_value(data, self.EMAIL)
            name = self.get_value(data, self.NAME)

            if not email or not name:
                self.stdout.write(
                    self.style.WARNING(
                        f"Row {row_number}: skipped — missing name or email."
                    )
                )
                skipped += 1
                continue

            timestamp = self.parse_timestamp(
                self.get_value(data, self.TIMESTAMP)
            )

            applicant, created = Applicant.objects.update_or_create(
                email=email.strip().lower(),
                defaults={
                    "timestamp": timestamp,
                    "name": name.strip(),
                    "phone_number": self.get_value(data, self.PHONE),
                    "linkedin_url": self.get_value(data, self.LINKEDIN),
                    "department": self.get_value(data, self.DEPARTMENT),
                    "semester": self.get_value(data, self.SEMESTER),
                    "college_roll_number": self.get_value(
                        data, self.ROLL_NUMBER
                    ),
                    "cv_url": self.get_value(data, self.CV),
                    "criticism_feedback": self.get_value(
                        data, self.CRITICISM
                    ),
                    "disagreement_approach": self.get_value(
                        data, self.DISAGREEMENT
                    ),
                    "personal_improvement": self.get_value(
                        data, self.PERSONAL_IMPROVEMENT
                    ),
                    "helping_team_member": self.get_value(
                        data, self.HELPING_TEAM_MEMBER
                    ),
                    "assigned_role_response": self.get_value(
                        data, self.ASSIGNED_ROLE
                    ),
                    "disagreement_with_director": self.get_value(
                        data, self.DISAGREE_DIRECTOR
                    ),
                    "motivation": self.get_value(data, self.MOTIVATION),
                    "relevant_experience": self.get_value(
                        data, self.EXPERIENCE
                    ),
                    "graphics_portfolio_url": self.get_value(
                        data, self.GRAPHICS_PORTFOLIO
                    ),
                    "photography_portfolio_url": self.get_value(
                        data, self.PHOTOGRAPHY_PORTFOLIO
                    ),
                    "content_portfolio_url": self.get_value(
                        data, self.CONTENT_PORTFOLIO
                    ),
                    "available_consistently": self.get_value(
                        data, self.AVAILABILITY
                    ),
                    "expected_impact": self.get_value(data, self.IMPACT),
                    "improvement_suggestions": self.get_value(
                        data, self.IMPROVEMENTS
                    ),
                    "questions_suggestions": self.get_value(
                        data, self.QUESTIONS
                    ),
                },
            )

            self.import_positions(
                applicant,
                self.get_value(data, self.POSITIONS),
            )

            if created:
                imported += 1
                action = "Imported"
            else:
                updated += 1
                action = "Updated"

            self.stdout.write(
                self.style.SUCCESS(
                    f"{action}: {applicant.name}"
                )
            )

        workbook.close()

        self.stdout.write("")
        self.stdout.write(
            self.style.SUCCESS(
                f"Done. Imported: {imported}, "
                f"Updated: {updated}, "
                f"Skipped: {skipped}"
            )
        )

    @staticmethod
    def clean_header(value):
        if value is None:
            return ""

        return re.sub(r"\s+", " ", str(value)).strip()

    def row_to_dict(self, row, headers):
        data = {}

        for index, header in enumerate(headers):
            if not header:
                continue

            value = row[index] if index < len(row) else None
            data[header] = value

        return data

    def get_value(self, data, header):
        cleaned_header = self.clean_header(header)

        for actual_header, value in data.items():
            if self.clean_header(actual_header) == cleaned_header:
                if value is None:
                    return ""

                if isinstance(value, datetime):
                    return value

                return str(value).strip()

        return ""

    @staticmethod
    def parse_timestamp(value):
        if not value:
            return timezone.now()

        if isinstance(value, datetime):
            if timezone.is_naive(value):
                return timezone.make_aware(value)
            return value

        value = str(value).strip()

        formats = [
            "%d/%m/%Y %H:%M:%S",
            "%m/%d/%Y %H:%M:%S",
            "%Y-%m-%d %H:%M:%S",
            "%Y-%m-%d %H:%M:%S.%f",
        ]

        for date_format in formats:
            try:
                parsed = datetime.strptime(value, date_format)

                if timezone.is_naive(parsed):
                    return timezone.make_aware(parsed)

                return parsed

            except ValueError:
                continue

        raise CommandError(
            f"Could not understand timestamp: {value}"
        )

    def import_positions(self, applicant, position_text):
        # Remove existing preferences so re-importing a spreadsheet
        # keeps the database synchronized with the latest response.
        PositionPreference.objects.filter(
            applicant=applicant
        ).delete()

        if not position_text:
            return

        position_names = [
            position.strip()
            for position in position_text.split(",")
            if position.strip()
        ]

        for preference_order, position_name in enumerate(
            position_names,
            start=1,
        ):
            position = Position.objects.filter(
                name__iexact=position_name
            ).first()

            if not position:
                self.stdout.write(
                    self.style.WARNING(
                        f"Unknown position for {applicant.name}: "
                        f"{position_name}"
                    )
                )
                continue

            PositionPreference.objects.create(
                applicant=applicant,
                position=position,
                preference_order=preference_order,
            )