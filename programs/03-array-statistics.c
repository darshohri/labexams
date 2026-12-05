/*
 * 3. Array Statistics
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
