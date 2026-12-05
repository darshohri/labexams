/* ==================== 28. Graph Matrix ==================== */
/*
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


/* ==================== 29. BFS Traversal ==================== */
/*
 * Description: Perform Breadth First Search on a graph using an adjacency matrix and a queue.
 */

#include <stdio.h>

int main()
{
    int a[20][20], visited[20] = {0};
    int queue[20];
    int n, start;
    int front = 0, rear = -1;
    int i, current;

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
        for(int j = 0; j < n; j++)
            scanf("%d", &a[i][j]);
    }

    printf("Enter starting vertex (0 to %d): ", n - 1);
    scanf("%d", &start);

    if(start < 0 || start >= n)
    {
        printf("Invalid vertex");
        return 0;
    }

    visited[start] = 1;
    queue[++rear] = start;

    printf("BFS Traversal: ");

    while(front <= rear)
    {
        current = queue[front++];

        printf("%d ", current);

        for(i = 0; i < n; i++)
        {
            if(a[current][i] == 1 && visited[i] == 0)
            {
                visited[i] = 1;
                queue[++rear] = i;
            }
        }
    }

    return 0;
}


/* ==================== 30. DFS Traversal ==================== */
/*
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
