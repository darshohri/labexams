/*
 * 35. Postfix Evaluation
 * Description: Evaluates a postfix expression using a stack and displays the final result.
 */

#include <stdio.h>
#include <ctype.h>

int stack[100], top = -1;

int main()
{
    char exp[100];
    int i, a, b, result;

    printf("Enter postfix expression: ");
    scanf("%99s", exp);

    for(i = 0; exp[i] != '\0'; i++)
    {
        if(isdigit((unsigned char)exp[i]))
            stack[++top] = exp[i] - '0';
        else
        {
            if(top < 1)
            {
                printf("Invalid expression");
                return 0;
            }

            b = stack[top--];
            a = stack[top--];

            switch(exp[i])
            {
                case '+': result = a + b; break;
                case '-': result = a - b; break;
                case '*': result = a * b; break;

                case '/':
                    if(b == 0)
                    {
                        printf("Division by zero");
                        return 0;
                    }
                    result = a / b;
                    break;

                default:
                    printf("Invalid operator");
                    return 0;
            }

            stack[++top] = result;
        }
    }

    if(top == 0)
        printf("Result = %d", stack[top]);
    else
        printf("Invalid expression");

    return 0;
}
