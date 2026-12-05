/*
 * 30. DFS Traversal
 * Description: Perform Depth First Search on a graph using an adjacency matrix and recursion.
 */

#include <stdio.h>

int a[20][20];
int visited[20] = {0};
int n;

void DFS(int v)
{
    int i;

    visited[v] = 1;

    printf("%d ", v);

    for(i = 0; i < n; i++)
    {
        if(a[v][i] == 1 && visited[i] == 0)
        {
            DFS(i);
        }
    }
}

int main()
{
    int i, j, start;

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

    printf("Enter starting vertex (0 to %d): ", n - 1);
    scanf("%d", &start);

    if(start < 0 || start >= n)
    {
        printf("Invalid vertex");
        return 0;
    }

    printf("DFS Traversal: ");

    DFS(start);

    return 0;
}
