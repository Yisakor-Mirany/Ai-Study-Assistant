import re


def extract_text_from_upload(file_bytes: bytes, filename: str) -> str:
    """
    Extract plain text from an uploaded file.
    Supports .txt files directly.
    For .pdf files, requires the 'pypdf' package.
    """
    if filename.lower().endswith(".pdf"):
        try:
            import io
            from pypdf import PdfReader

            reader = PdfReader(io.BytesIO(file_bytes))
            pages = [page.extract_text() or "" for page in reader.pages]
            return "\n\n".join(pages).strip()
        except ImportError:
            raise ValueError(
                "PDF support requires the 'pypdf' package. "
                "Install it with: pip install pypdf"
            )
    elif filename.lower().endswith(".txt"):
        return file_bytes.decode("utf-8", errors="replace").strip()
    else:
        raise ValueError(
            f"Unsupported file type: '{filename}'. Only .txt and .pdf are supported."
        )


def sanitize_title(title: str, max_length: int = 100) -> str:
    """Strip extra whitespace and truncate a session title."""
    title = re.sub(r"\s+", " ", title).strip()
    return title[:max_length] if len(title) > max_length else title
