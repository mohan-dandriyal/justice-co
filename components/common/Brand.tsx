import Image from "next/image";

export default function Brand({ className, src, alt, linkTo }: { className?: string; src: string; alt: string; linkTo: string }) {
    return (
        <a href={linkTo} aria-label="SportX Sports Academy" className={`inline-block ${className ?? ""}`}>
            <Image
                src={src}
                alt={alt}
                width={150}
                height={50}
                className="h-auto w-[150px] lg:w-[200px]"
                priority
            />
        </a>
    );
}