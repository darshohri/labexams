/* ==================== 16. Stack Operations ==================== */
/* Description: Implement a stack using an array with Push, Pop, Peek and Display operations. */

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


/* ==================== 17. Balanced Parentheses ==================== */
/* Description: Check whether opening and closing brackets match correctly using a stack. */

#include <stdio.h>
#include <string.h>

int main()
{
    char exp[100], stack[100];
    int top = -1, i, valid = 1;

    printf("Enter expression: ");
    scanf("%99s", exp);

    for(i = 0; exp[i] != '\0'; i++)
    {
        if(exp[i] == '(' || exp[i] == '{' || exp[i] == '[')
        {
            stack[++top] = exp[i];
        }
        else if(exp[i] == ')' || exp[i] == '}' || exp[i] == ']')
        {
            if(top == -1)
            {
                valid = 0;
                break;
            }

            if((exp[i] == ')' && stack[top] == '(') ||
               (exp[i] == '}' && stack[top] == '{') ||
               (exp[i] == ']' && stack[top] == '['))
            {
                top--;
            }
            else
            {
                valid = 0;
                break;
            }
        }
    }

    if(top != -1)
        valid = 0;

    if(valid)
        printf("Balanced Expression");
    else
        printf("Unbalanced Expression");

    return 0;
}


/* ==================== 18. Infix Postfix ==================== */
/* Description: Convert an arithmetic expression from infix notation to postfix notation using a stack. Supports single-character operands (e.g., A+B*C) and operators +, -, *, /, ^. */

#include <stdio.h>
#include <ctype.h>

char stack[100];
int top = -1;

int precedence(char c)
{
    if(c == '^')
        return 3;

    if(c == '*' || c == '/')
        return 2;

    if(c == '+' || c == '-')
        return 1;

    return 0;
}

int main()
{
    char infix[100], postfix[100];
    int i, k = 0;

    printf("Enter infix expression: ");
    scanf("%99s", infix);

    for(i = 0; infix[i] != '\0'; i++)
    {
        char c = infix[i];

        if(isalnum((unsigned char)c))
        {
            postfix[k++] = c;
        }
        else if(c == '(')
        {
            stack[++top] = c;
        }
        else if(c == ')')
        {
            while(top != -1 && stack[top] != '(')
                postfix[k++] = stack[top--];

            if(top == -1)
            {
                printf("Invalid expression");
                return 0;
            }

            top--;
        }
        else if(c == '+' || c == '-' || c == '*' ||
                c == '/' || c == '^')
        {
            while(top != -1 && stack[top] != '(' &&
                  (precedence(stack[top]) > precedence(c) ||
                  (precedence(stack[top]) == precedence(c) && c != '^')))
            {
                postfix[k++] = stack[top--];
            }

            stack[++top] = c;
        }
        else
        {
            printf("Invalid character");
            return 0;
        }
    }

    while(top != -1)
    {
        if(stack[top] == '(')
        {
            printf("Invalid expression");
            return 0;
        }

        postfix[k++] = stack[top--];
    }

    postfix[k] = '\0';

    printf("Postfix = %s", postfix);

    return 0;
}
