function fibonacci(n) {
    if (n === 0) {
        return [0];
    }
    if (n === 1) {
        return [0, 1];
    }
    const seq = fibonacci(n - 1);
    return [...seq, seq[seq.length - 1] + seq[seq.length - 2]];
}

// Jangan hapus kode di bawah ini!
export default fibonacci;
