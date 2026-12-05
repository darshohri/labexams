/*
 * 28. Graph Matrix
 * Description: Represent a graph using an adjacency matrix and display its connections.
 */

#include <stdio.h>

int main()
{
    int a[20][20];
    int n, i, j;

    printf("Enter number of vertices: ");
    scanf("%d", &n);

    if(n < 1 || n > 20)
    {
        printf("Invalid number of vertices");
        return 0;
    }

    printf("Enter adjacency matrix:\n");

    for(i = 0; i < n; i++)
    {
        for(j = 0; j < n; j++)
            scanf("%d", &a[i][j]);
    }

    printf("Adjacency Matrix:\n");

    for(i = 0; i < n; i++)
    {
        for(j = 0; j < n; j++)
            printf("%d ", a[i][j]);

        printf("\n");
    }

    return 0;
}
