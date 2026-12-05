/*
 * 16. Stack Operations
 * Description: Implement a stack using an array with Push, Pop, Peek and Display operations.
 */

#include <stdio.h>

#define SIZE 100

int stack[SIZE];
int top = -1;

void push(int x)
{
    if(top == SIZE - 1)
        printf("Stack Overflow\n");
    else
    {
        stack[++top] = x;
        printf("Inserted\n");
    }
}

void pop()
{
    if(top == -1)
        printf("Stack Underflow\n");
    else
        printf("Deleted = %d\n", stack[top--]);
}

void peek()
{
    if(top == -1)
        printf("Stack Empty\n");
    else
        printf("Top = %d\n", stack[top]);
}

void display()
{
    int i;

    if(top == -1)
        printf("Stack Empty\n");
    else
    {
        for(i = top; i >= 0; i--)
            printf("%d ", stack[i]);

        printf("\n");
    }
}

int main()
{
    int ch, x;

    do
    {
        printf("\n1.Push 2.Pop 3.Peek 4.Display 5.Exit\n");
        scanf("%d", &ch);

        switch(ch)
        {
            case 1:
                printf("Enter value: ");
                scanf("%d", &x);
                push(x);
                break;

            case 2:
                pop();
                break;

            case 3:
                peek();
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
