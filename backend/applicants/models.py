from django.db import models


class Position(models.Model):
    name = models.CharField(max_length=100, unique=True)

    def __str__(self):
        return self.name


class Applicant(models.Model):
    # Basic Information
    timestamp = models.DateTimeField()
    email = models.EmailField()
    name = models.CharField(max_length=150)
    phone_number = models.CharField(max_length=30, blank=True)
    linkedin_url = models.URLField(max_length=500, blank=True)

    # Academic Information
    department = models.CharField(max_length=100, blank=True)
    semester = models.CharField(max_length=50, blank=True)
    college_roll_number = models.CharField(max_length=20, blank=True)

    # Documents
    cv_url = models.URLField(max_length=1000, blank=True)

    # Assessment Questions
    criticism_feedback = models.TextField(blank=True)
    disagreement_approach = models.TextField(blank=True)
    personal_improvement = models.TextField(blank=True)
    helping_team_member = models.TextField(blank=True)
    assigned_role_response = models.TextField(blank=True)
    disagreement_with_director = models.TextField(blank=True)

    # Motivation & Experience
    motivation = models.TextField(blank=True)
    relevant_experience = models.TextField(blank=True)

    # Portfolios
    graphics_portfolio_url = models.URLField(max_length=1000, blank=True)
    photography_portfolio_url = models.URLField(max_length=1000, blank=True)
    content_portfolio_url = models.URLField(max_length=1000, blank=True)

    # Commitment & Feedback
    available_consistently = models.TextField(blank=True)
    expected_impact = models.TextField(blank=True)
    improvement_suggestions = models.TextField(blank=True)
    questions_suggestions = models.TextField(blank=True)

    # Application Status
    STATUS_CHOICES = [
        ("pending", "Pending"),
        ("shortlisted", "Shortlisted"),
        ("interviewed", "Interviewed"),
        ("selected", "Selected"),
        ("rejected", "Rejected"),
    ]

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="pending",
    )

    # Selected positions
    positions = models.ManyToManyField(
        Position,
        through="PositionPreference",
        related_name="applicants",
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name


class PositionPreference(models.Model):
    applicant = models.ForeignKey(Applicant, on_delete=models.CASCADE)
    position = models.ForeignKey(Position, on_delete=models.CASCADE)

    # 1 = first choice, 2 = second choice, 3 = third choice
    preference_order = models.PositiveSmallIntegerField(
        null=True,
        blank=True,
    )

class OCMember(models.Model):
        applicant = models.ForeignKey(
            Applicant,
            on_delete=models.CASCADE,
            related_name="oc_memberships",
        )

position = models.ForeignKey(
        Position,
        on_delete=models.CASCADE,
        related_name="oc_members",
    )

class Meta:
    unique_together = ("applicant", "position")

    def __str__(self):
        return f"{self.applicant.name} - {self.position.name}"