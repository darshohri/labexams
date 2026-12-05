/* ==================== 1. Array Insertion ==================== */
/*
 * Description: Insert an element at a user-specified position in an array.
 */

#include <stdio.h>

int main()
{
    int a[100], n, i, pos, value;

    printf("Enter number of elements: ");
    scanf("%d", &n);

    printf("Enter array elements:\n");
    for(i = 0; i < n; i++)
        scanf("%d", &a[i]);

    printf("Enter position and value: ");
    scanf("%d%d", &pos, &value);

    if(pos < 1 || pos > n + 1 || n >= 100)
    {
        printf("Invalid position");
    }
    else
    {
        for(i = n; i >= pos; i--)
            a[i] = a[i - 1];

        a[pos - 1] = value;
        n++;

        printf("Updated array:\n");

        for(i = 0; i < n; i++)
            printf("%d ", a[i]);
    }

    return 0;
}


/* ==================== 2. Array Deletion ==================== */
/*
 * Description: Delete an element from a specified position in an array.
 */

#include <stdio.h>

int main()
{
    int a[100], n, i, pos;

    printf("Enter number of elements: ");
    scanf("%d", &n);

    printf("Enter array elements:\n");
    for(i = 0; i < n; i++)
        scanf("%d", &a[i]);

    printf("Enter position to delete: ");
    scanf("%d", &pos);

    if(pos < 1 || pos > n)
    {
        printf("Invalid position");
    }
    else
    {
        for(i = pos - 1; i < n - 1; i++)
            a[i] = a[i + 1];

        n--;

        printf("Updated array:\n");

        for(i = 0; i < n; i++)
            printf("%d ", a[i]);
    }

    return 0;
}


/* ==================== 3. Array Statistics ==================== */
/*
 * Description: Find the largest, smallest, second-largest element, sum and average of array elements.
 */

#include <stdio.h>

int main()
{
    int a[100], n, i;
    int max, min, second;
    int sum = 0, found = 0;

    printf("Enter number of elements: ");
    scanf("%d", &n);

    if(n < 1 || n > 100)
    {
        printf("Invalid size");
        return 0;
    }

    printf("Enter elements:\n");

    for(i = 0; i < n; i++)
    {
        scanf("%d", &a[i]);
        sum += a[i];
    }

    max = min = a[0];

    for(i = 1; i < n; i++)
    {
        if(a[i] > max)
            max = a[i];

        if(a[i] < min)
            min = a[i];
    }

    for(i = 0; i < n; i++)
    {
        if(a[i] < max)
        {
            if(!found || a[i] > second)
            {
                second = a[i];
                found = 1;
            }
        }
    }

    printf("Largest = %d\n", max);
    printf("Smallest = %d\n", min);
    printf("Sum = %d\n", sum);
    printf("Average = %.2f\n", (float)sum / n);

    if(found)
        printf("Second Largest = %d", second);
    else
        printf("No second largest distinct element");

    return 0;
}


/* ==================== 4. Array Reverse ==================== */
/*
 * Description: Reverse an array and display the elements in reverse order.
 */

#include <stdio.h>

int main()
{
    int a[100], n, i, temp;

    printf("Enter number of elements: ");
    scanf("%d", &n);

    printf("Enter elements:\n");

    for(i = 0; i < n; i++)
        scanf("%d", &a[i]);

    for(i = 0; i < n / 2; i++)
    {
        temp = a[i];
        a[i] = a[n - 1 - i];
        a[n - 1 - i] = temp;
    }

    printf("Reversed array:\n");

    for(i = 0; i < n; i++)
        printf("%d ", a[i]);

    return 0;
}
