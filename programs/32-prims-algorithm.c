/*
 * 32. Prim's Algorithm
 * Description: Find the Minimum Spanning Tree (MST) of a connected, undirected, weighted graph.
 * Remember:
 * - Start from any vertex.
 * - Find the minimum edge connecting visited to unvisited vertices.
 * - Add the new vertex.
 * - Repeat until n-1 edges are selected.
 */

#include <stdio.h>

#define INF 9999

int main()
{
    int a[20][20], visited[20] = {0};
    int n, i, j, edges = 0;
    int min, u = -1, v = -1;
    int cost = 0;

    printf("Enter number of vertices: ");
    scanf("%d", &n);

    printf("Enter weighted adjacency matrix:\n");

    for(i = 0; i < n; i++)
    {
        for(j = 0; j < n; j++)
        {
            scanf("%d", &a[i][j]);

            if(i != j && a[i][j] == 0)
                a[i][j] = INF;
        }
    }

    visited[0] = 1;

    printf("MST Edges:\n");

    while(edges < n - 1)
    {
        min = INF;
        u = -1;
        v = -1;

        for(i = 0; i < n; i++)
        {
            if(visited[i])
            {
                for(j = 0; j < n; j++)
                {
                    if(!visited[j] && a[i][j] < min)
                    {
                        min = a[i][j];
                        u = i;
                        v = j;
                    }
                }
            }
        }

        if(u == -1)
        {
            printf("Graph is disconnected");
            return 0;
        }

        printf("%d - %d = %d\n", u, v, min);

        cost += min;
        visited[v] = 1;
        edges++;
    }

    printf("Minimum Cost = %d", cost);

    return 0;
}
