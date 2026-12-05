/*
 * 6. Binary Search
 * Description: Search for an element in a sorted array using Binary Search and count comparisons.
 */

#include <stdio.h>

int main()
{
    int a[100], n, i, key;
    int low, high, mid;
    int count = 0, found = 0;

    printf("Enter number of elements: ");
    scanf("%d", &n);

    printf("Enter sorted elements:\n");

    for(i = 0; i < n; i++)
        scanf("%d", &a[i]);

    printf("Enter element to search: ");
    scanf("%d", &key);

    low = 0;
    high = n - 1;

    while(low <= high)
    {
        mid = (low + high) / 2;
        count++;

        if(a[mid] == key)
        {
            printf("Found at position %d\n", mid + 1);
            found = 1;
            break;
        }
        else if(key < a[mid])
            high = mid - 1;
        else
            low = mid + 1;
    }

    if(!found)
        printf("Element not found\n");

    printf("Comparisons = %d", count);

    return 0;
}
