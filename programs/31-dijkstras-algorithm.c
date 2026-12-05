/*
 * 31. Dijkstra's Algorithm
 * Description: Find the shortest distance from a source vertex to every other vertex in a weighted graph.
 * Remember:
 * - dist[] stores shortest distances.
 * - visited[] tracks processed vertices.
 * - Always select the unvisited vertex with minimum distance.
 * - Dijkstra does not work correctly with negative-weight edges.
 */

#include <stdio.h>

#define INF 9999

int main()
{
    int a[20][20], dist[20], visited[20] = {0};
    int n, source, i, j, count;
    int min, u;

    printf("Enter number of vertices: ");
    scanf("%d", &n);

    printf("Enter weighted adjacency matrix (0 for no edge):\n");

    for(i = 0; i < n; i++)
    {
        for(j = 0; j < n; j++)
        {
            scanf("%d", &a[i][j]);

            if(i != j && a[i][j] == 0)
                a[i][j] = INF;
        }
    }

    printf("Enter source vertex: ");
    scanf("%d", &source);

    if(source < 0 || source >= n)
    {
        printf("Invalid source");
        return 0;
    }

    for(i = 0; i < n; i++)
        dist[i] = INF;

    dist[source] = 0;

    for(count = 0; count < n - 1; count++)
    {
        min = INF;
        u = -1;

        for(i = 0; i < n; i++)
        {
            if(!visited[i] && dist[i] < min)
            {
                min = dist[i];
                u = i;
            }
        }

        if(u == -1)
            break;

        visited[u] = 1;

        for(j = 0; j < n; j++)
        {
            if(!visited[j] && a[u][j] != INF &&
               dist[u] + a[u][j] < dist[j])
            {
                dist[j] = dist[u] + a[u][j];
            }
        }
    }

    printf("\nShortest distances:\n");

    for(i = 0; i < n; i++)
    {
        if(dist[i] == INF)
            printf("%d -> Unreachable\n", i);
        else
            printf("%d -> %d\n", i, dist[i]);
    }

    return 0;
}
