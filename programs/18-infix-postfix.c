/*
 * 18. Infix Postfix
 * Description: Convert an arithmetic expression from infix notation to postfix notation using a stack. Supports single-character operands (e.g., A+B*C) and operators +, -, *, /, ^.
 */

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
