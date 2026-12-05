/*
 * 21. Singly Linked List
 * Description: Implement a singly linked list with insertion, deletion, searching and display operations.
 */

#include <stdio.h>
#include <stdlib.h>

struct Node
{
    int data;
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

    if(head == NULL)
        head = newNode;
    else
    {
        temp = head;

        while(temp->next != NULL)
            temp = temp->next;

        temp->next = newNode;
    }
}

void delete(int x)
{
    struct Node *temp = head, *prev = NULL;

    while(temp != NULL && temp->data != x)
    {
        prev = temp;
        temp = temp->next;
    }

    if(temp == NULL)
    {
        printf("Not found\n");
        return;
    }

    if(prev == NULL)
        head = temp->next;
    else
        prev->next = temp->next;

    free(temp);

    printf("Deleted\n");
}

void search(int x)
{
    struct Node *temp = head;
    int pos = 1;

    while(temp != NULL)
    {
        if(temp->data == x)
        {
            printf("Found at position %d\n", pos);
            return;
        }

        temp = temp->next;
        pos++;
    }

    printf("Not found\n");
}

void display()
{
    struct Node *temp = head;

    while(temp != NULL)
    {
        printf("%d -> ", temp->data);
        temp = temp->next;
    }

    printf("NULL\n");
}

int main()
{
    int ch, x;

    do
    {
        printf("\n1.Insert 2.Delete 3.Search 4.Display 5.Exit\n");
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
                scanf("%d", &x);
                search(x);
                break;

            case 4:
                display();
                break;

            case 5:
                break;

            default:
                printf("Invalid choice\n");
        }

    } while(ch != 5);

    return 0;
}
