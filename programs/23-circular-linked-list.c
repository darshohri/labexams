/*
 * 23. Circular Linked List
 * Description: Implement a circular linked list with insertion, deletion and display operations.
 */

#include <stdio.h>
#include <stdlib.h>

struct Node
{
    int data;
    struct Node *next;
};

struct Node *last = NULL;

void insert(int x)
{
    struct Node *newNode;

    newNode = malloc(sizeof(struct Node));

    if(newNode == NULL)
        return;

    newNode->data = x;

    if(last == NULL)
    {
        last = newNode;
        newNode->next = newNode;
    }
    else
    {
        newNode->next = last->next;
        last->next = newNode;
        last = newNode;
    }
}

void delete(int x)
{
    struct Node *temp, *prev;

    if(last == NULL)
    {
        printf("List Empty\n");
        return;
    }

    temp = last->next;
    prev = last;

    do
    {
        if(temp->data == x)
        {
            if(temp == last && temp->next == last)
                last = NULL;
            else
            {
                prev->next = temp->next;

                if(temp == last)
                    last = prev;
            }

            free(temp);
            printf("Deleted\n");
            return;
        }

        prev = temp;
        temp = temp->next;

    } while(temp != last->next);

    printf("Not found\n");
}

void display()
{
    struct Node *temp;

    if(last == NULL)
    {
        printf("List Empty\n");
        return;
    }

    temp = last->next;

    do
    {
        printf("%d ", temp->data);
        temp = temp->next;
    } while(temp != last->next);

    printf("\n");
}

int main()
{
    int ch, x;

    do
    {
        printf("\n1.Insert 2.Delete 3.Display 4.Exit\n");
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
                display();
                break;

            case 4:
                break;

            default:
                printf("Invalid choice\n");
        }

    } while(ch != 4);

    return 0;
}
