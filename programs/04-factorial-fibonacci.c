/* ==================== 12. Factorial ==================== */
/*
 * Description: Calculate the factorial of a number using a recursive function.
 */

#include <stdio.h>

int factorial(int n)
{
    if(n == 0 || n == 1)
        return 1;

    return n * factorial(n - 1);
}

int main()
{
    int n;

    printf("Enter a number: ");
    scanf("%d", &n);

    if(n < 0 || n > 12)
        printf("Invalid input");
    else
        printf("Factorial = %d", factorial(n));

    return 0;
}


/* ==================== 13. Fibonacci ==================== */
/*
 * Description: Generate the Fibonacci series using recursion.
 */

#include <stdio.h>

int fib(int n)
{
    if(n == 0)
        return 0;

    if(n == 1)
        return 1;

    return fib(n - 1) + fib(n - 2);
}

int main()
{
    int n, i;

    printf("Enter number of terms: ");
    scanf("%d", &n);

    if(n < 0 || n > 40)
    {
        printf("Invalid input");
        return 0;
    }

    for(i = 0; i < n; i++)
        printf("%d ", fib(i));

    return 0;
}
