/*
 * 22. Doubly Linked List
 * Description: Implement a doubly linked list with insertion, deletion and forward/backward traversal.
 */

#include <stdio.h>
#include <stdlib.h>

struct Node
{
    int data;
    struct Node *prev;
    struct Node *next;
};

struct Node *head = NULL;

void insert(int x)
{
    struct Node *newNode, *temp;

    newNode = malloc(sizeof(struct Node));

    if(newNode == NULL)
        return;

    newNode->data = x;
    newNode->next = NULL;
    newNode->prev = NULL;

    if(head == NULL)
        head = newNode;
    else
    {
        temp = head;

        while(temp->next != NULL)
            temp = temp->next;

        temp->next = newNode;
        newNode->prev = temp;
    }
}

void delete(int x)
{
    struct Node *temp = head;

    while(temp != NULL && temp->data != x)
        temp = temp->next;

    if(temp == NULL)
    {
        printf("Not found\n");
        return;
    }

    if(temp->prev != NULL)
        temp->prev->next = temp->next;
    else
        head = temp->next;

    if(temp->next != NULL)
        temp->next->prev = temp->prev;

    free(temp);

    printf("Deleted\n");
}

void forward()
{
    struct Node *temp = head;

    while(temp != NULL)
    {
        printf("%d ", temp->data);
        temp = temp->next;
    }

    printf("\n");
}

void backward()
{
    struct Node *temp = head;

    if(temp == NULL)
        return;

    while(temp->next != NULL)
        temp = temp->next;

    while(temp != NULL)
    {
        printf("%d ", temp->data);
        temp = temp->prev;
    }

    printf("\n");
}

int main()
{
    int ch, x;

    do
    {
        printf("\n1.Insert 2.Delete 3.Forward 4.Backward 5.Exit\n");
        scanf("%d", &ch);

        switch(ch)
        {
            case 1:
                scanf("%d", &x);
                insert(x);
                break;

            case 2:
                scanf("%d", &x);
                delete(x);
                break;

            case 3:
                forward();
                break;

            case 4:
                backward();
                break;

            case 5:
                break;

            default:
                printf("Invalid choice\n");
        }

    } while(ch != 5);

    return 0;
}
