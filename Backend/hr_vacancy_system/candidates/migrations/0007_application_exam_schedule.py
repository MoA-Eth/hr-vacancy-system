from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('candidates', '0006_candidate_training_history'),
    ]

    operations = [
        migrations.AddField(
            model_name='application',
            name='exam_datetime',
            field=models.DateTimeField(blank=True, null=True),
        ),
        migrations.AddField(
            model_name='application',
            name='exam_location',
            field=models.CharField(blank=True, max_length=255),
        ),
    ]
