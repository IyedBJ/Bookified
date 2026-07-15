import Link from "next/link";
import { BookCardProps } from "@/types";
import Image from "next/image";

const BookCard = ({ title, author, coverURL, slug }: BookCardProps) => {
    // 1. Vous définissez correctement la variable ici :
    const validCoverURL = coverURL && coverURL.trim() !== '' ? coverURL : '/assets/logo.png';

    return (
        <Link href={`/books/${slug}`}>
            <article className="book-card">
                <figure className="book-card-figure">
                    <div className="book-card-cover-wrapper">
                        {/* 2. CORRECTION : Utilisez "validCoverURL" à la place de "coverURL" */}
                        <Image 
                            src={validCoverURL} 
                            alt={title} 
                            width={133} 
                            height={200} 
                            className="book-card-cover" 
                        />
                    </div>

                    <figcaption className="book-card-meta">
                        <h3 className="book-card-title">{title}</h3>
                        <p className="book-card-author">{author}</p>
                    </figcaption>
                </figure>
            </article>
        </Link>
    )
}

export default BookCard;