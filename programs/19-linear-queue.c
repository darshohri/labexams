/*
 * 19. Linear Queue
 * Description: Implement a linear queue using an array with Enqueue, Dequeue and Display operations.
 */

#include <stdio.h>

#define SIZE 100

int queue[SIZE];
int front = 0, rear = -1;

void enqueue(int x)
{
    if(rear == SIZE - 1)
        printf("Queue Full\n");
    else
    {
        queue[++rear] = x;
        printf("Inserted\n");
    }
}

void dequeue()
{
    if(front > rear)
        printf("Queue Empty\n");
    else
    {
        printf("Deleted = %d\n", queue[front]);
        front++;
    }

    if(front > rear)
    {
        front = 0;
        rear = -1;
    }
}

void display()
{
    int i;

    if(front > rear)
        printf("Queue Empty\n");
    else
    {
        for(i = front; i <= rear; i++)
            printf("%d ", queue[i]);

        printf("\n");
    }
}

int main()
{
    int ch, x;

    do
    {
        printf("\n1.Enqueue 2.Dequeue 3.Display 4.Exit\n");
        scanf("%d", &ch);

        switch(ch)
        {
            case 1:
                printf("Enter value: ");
                scanf("%d", &x);
                enqueue(x);
                break;

            case 2:
                dequeue();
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
