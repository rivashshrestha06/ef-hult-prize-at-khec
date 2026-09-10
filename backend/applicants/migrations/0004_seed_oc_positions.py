from django.db import migrations


def create_positions(apps, schema_editor):
    Position = apps.get_model("applicants", "Position")

    positions = [
        "Campus Director",
        "Deputy Campus Director",
        "Events & Operations Manager",
        "Logistics Coordinator",
        "Teams Coordinator",
        "Judge & Mentor Co-Ordinator",
        "Sponsorship & Partnership Manager",
        "EMCEE",
        "Graphics Designer",
        "Photography / Videography",
        "Content Creator",
    ]

    for position_name in positions:
        Position.objects.get_or_create(name=position_name)


def remove_positions(apps, schema_editor):
    Position = apps.get_model("applicants", "Position")

    positions = [
        "Campus Director",
        "Deputy Campus Director",
        "Events & Operations Manager",
        "Logistics Coordinator",
        "Teams Coordinator",
        "Judge & Mentor Co-Ordinator",
        "Sponsorship & Partnership Manager",
        "EMCEE",
        "Graphics Designer",
        "Photography / Videography",
        "Content Creator",
    ]

    Position.objects.filter(name__in=positions).delete()


class Migration(migrations.Migration):

    dependencies = [
        ("applicants", "0003_alter_positionpreference_position_ocmember"),
    ]

    operations = [
        migrations.RunPython(create_positions, remove_positions),
    ]