import graphene
from graphene_django import DjangoObjectType
from .models import Organization, Project, Task, TaskComment
from django.shortcuts import get_object_or_404

# ---------------- TYPES ----------------

class OrganizationType(DjangoObjectType):
    class Meta:
        model = Organization

class ProjectType(DjangoObjectType):
    class Meta:
        model = Project

class TaskType(DjangoObjectType):
    class Meta:
        model = Task

class TaskCommentType(DjangoObjectType):
    class Meta:
        model = TaskComment


# ---------------- QUERIES ----------------

class Query(graphene.ObjectType):
    projects_by_org = graphene.List(ProjectType, slug=graphene.String(required=True))
    tasks_by_project = graphene.List(TaskType, project_id=graphene.Int(required=True))

    project = graphene.Field(ProjectType, id=graphene.ID(required=True))
    task = graphene.Field(TaskType, id=graphene.ID(required=True))

    def resolve_projects_by_org(self, info, slug):
        return Project.objects.filter(organization__slug=slug)

    def resolve_tasks_by_project(self, info, project_id):
        return Task.objects.filter(project_id=project_id)

    def resolve_project(self, info, id):
        return get_object_or_404(Project, id=id)

    def resolve_task(self, info, id):
        return get_object_or_404(Task, id=id)


# ---------------- MUTATIONS ----------------

class CreateOrganization(graphene.Mutation):
    class Arguments:
        name = graphene.String(required=True)
        slug = graphene.String(required=True)
        contact_email = graphene.String(required=True)

    organization = graphene.Field(OrganizationType)

    def mutate(self, info, name, slug, contact_email):
        org = Organization.objects.create(
            name=name,
            slug=slug,
            contact_email=contact_email
        )
        return CreateOrganization(organization=org)


class CreateProject(graphene.Mutation):
    class Arguments:
        org_slug = graphene.String(required=True)
        name = graphene.String(required=True)
        description = graphene.String()
        status = graphene.String()
        due_date = graphene.Date()

    project = graphene.Field(ProjectType)

    def mutate(self, info, org_slug, name, description="", status="ACTIVE", due_date=None):
        org = Organization.objects.get(slug=org_slug)
        project = Project.objects.create(
            organization=org,
            name=name,
            description=description,
            status=status,
            due_date=due_date
        )
        return CreateProject(project=project)


class CreateTask(graphene.Mutation):
    class Arguments:
        project_id = graphene.Int(required=True)
        title = graphene.String(required=True)
        description = graphene.String()
        status = graphene.String()
        assignee_email = graphene.String()
        due_date = graphene.Date()

    task = graphene.Field(TaskType)

    def mutate(self, info, project_id, title, description="", status="TODO", assignee_email="", due_date=None):
        project = Project.objects.get(id=project_id)
        task = Task.objects.create(
            project=project,
            title=title,
            description=description,
            status=status,
            assignee_email=assignee_email,
            due_date=due_date
        )
        return CreateTask(task=task)


class UpdateTask(graphene.Mutation):
    class Arguments:
        task_id = graphene.Int(required=True)
        title = graphene.String()
        description = graphene.String()
        status = graphene.String()
        assignee_email = graphene.String()
        due_date = graphene.Date()

    task = graphene.Field(TaskType)

    def mutate(self, info, task_id, **kwargs):
        task = Task.objects.get(id=task_id)
        for key, value in kwargs.items():
            if value is not None:
                setattr(task, key, value)
        task.save()
        return UpdateTask(task=task)


class AddTaskComment(graphene.Mutation):
    class Arguments:
        task_id = graphene.Int(required=True)
        content = graphene.String(required=True)
        author_email = graphene.String(required=True)

    comment = graphene.Field(TaskCommentType)

    def mutate(self, info, task_id, content, author_email):
        task = Task.objects.get(id=task_id)
        new_comment = TaskComment.objects.create(
            task=task,
            content=content,
            author_email=author_email
        )
        return AddTaskComment(comment=new_comment)


class DeleteProject(graphene.Mutation):
    class Arguments:
        project_id = graphene.Int(required=True)

    ok = graphene.Boolean()

    def mutate(self, info, project_id):
        try:
            Project.objects.get(id=project_id).delete()
            return DeleteProject(ok=True)
        except:
            return DeleteProject(ok=False)


class DeleteTask(graphene.Mutation):
    class Arguments:
        task_id = graphene.Int(required=True)

    ok = graphene.Boolean()

    def mutate(self, info, task_id):
        try:
            Task.objects.get(id=task_id).delete()
            return DeleteTask(ok=True)
        except:
            return DeleteTask(ok=False)


# ---------------- SCHEMA ----------------

class Mutation(graphene.ObjectType):
    create_organization = CreateOrganization.Field()
    create_project = CreateProject.Field()
    create_task = CreateTask.Field()
    update_task = UpdateTask.Field()
    add_task_comment = AddTaskComment.Field()

    delete_project = DeleteProject.Field()
    delete_task = DeleteTask.Field()


schema = graphene.Schema(query=Query, mutation=Mutation)
