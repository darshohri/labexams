/*
 * 24. Reverse Linked List
 * Description: Reverse the links of a singly linked list and display the reversed list.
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

void reverse()
{
    struct Node *prev = NULL;
    struct Node *current = head;
    struct Node *next;

    while(current != NULL)
    {
        next = current->next;
        current->next = prev;
        prev = current;
        current = next;
    }

    head = prev;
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
    int n, i, x;

    printf("Enter number of nodes: ");
    scanf("%d", &n);

    for(i = 0; i < n; i++)
    {
        scanf("%d", &x);
        insert(x);
    }

    printf("Original list:\n");
    display();

    reverse();

    printf("Reversed list:\n");
    display();

    return 0;
}
