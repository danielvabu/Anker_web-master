import Image from "next/image"
import Link from "next/link"
import { NewPasswordForm } from "../../components/new-password-form"

export default function NewPasswordPage() {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="relative hidden bg-muted lg:block">
        <Image
          src="https://images.pexels.com/photos/30863113/pexels-photo-30863113/free-photo-of-rascacielos-moderno-en-el-distrito-financiero-de-miami-beach.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
          alt="Imagen"
          fill
          style={{ objectFit: "cover" }}
          className="dark:brightness-[0.2] dark:grayscale"
        />
      </div>
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <Link href="/" className="flex items-center gap-2">
            {/* Se aumentó el tamaño del logo a h-32 */}
            <Image 
              src="https://ankerweb.s3.us-east-1.amazonaws.com/Logos+Editables+Anker_Mesa+de+trabajo+1.png" 
              alt="Anker Logo" 
              width={200} // Ajusta el ancho según necesites
              height={112} // Ajusta la altura para que coincida aproximadamente con h-28
              className="h-28 w-auto" 
            />
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-xs">
            <NewPasswordForm />
          </div>
        </div>
      </div>
    </div>
  )
}