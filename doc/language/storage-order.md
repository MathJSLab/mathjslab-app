# Linear indexing and storage order

Linear indexing visits a numeric matrix column by column. For a matrix with
`rows` rows, entry `(row,column)` has one-based linear index
`row + (column-1)*rows`.

```matlab
A = [1,2,3;4,5,6];
linear_values = A(:);
example_check = all(linear_values == [1;4;2;5;3;6]) && A(4) == 5
```

For dimensions $d_1,\ldots,d_n$ and one-based subscripts $i_1,\ldots,i_n$, the
corresponding column-major linear index is

$$
1+\sum_{k=1}^{n}(i_k-1)\prod_{j=1}^{k-1}d_j.
$$

MathJSLab 3.0.0 also uses this order for its internal JavaScript storage:
`MultiArray.array` is one generic Array, with the first dimension varying
fastest and pages occupying consecutive segments. For zero-based JavaScript
subscripts, entry `(row,column)` is at `row + column*rows`. The slots retain
generic value objects and both numeric backends; this does not promise a
contiguous native memory block.

Interface renderers may construct rows for presentation. Those rows do not
change the canonical storage order. The version 1 runtime codec separately
preserves its external row/page traversal and precision decisions; direct
`JSON.stringify` of a `MultiArray` exposes the linear `array` property and is
not that transport contract. See the
[engine migration guide](../engine-3.0.0-migration.md) for application
integration.
