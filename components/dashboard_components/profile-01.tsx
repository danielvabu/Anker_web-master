import { LogOut, MoveUpRight, Settings, FileText } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {useEffect, useState} from "react";

interface MenuItem {
  label: string
  value?: string
  href: string
  icon?: React.ReactNode
  external?: boolean
}

interface Profile01Props {
  name: string
  role: string
  avatar: string
}

const defaultProfile = {
  name: "user name",
  role: " Rol",
  avatar: "https://cdn-icons-png.flaticon.com/128/3006/3006899.png",
} satisfies Required<Profile01Props>


export default function Profile01({
}: Partial<Profile01Props> = defaultProfile) {

  const [data, setData] = useState<Profile01Props>(defaultProfile);

  const router = useRouter();
  
  const handleLogout = async () => {
    try {
      const response = await fetch('/api/signout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (response.ok) {
        sessionStorage.clear();
        router.push('/');
        window.location.reload();
      } else {
        console.warn('Unable to log out');
        console.error('Error al cerrar sesión');
        window.location.reload();
      }
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  };
  
  const menuItems: MenuItem[] = [
    {
      label: "Settings",
      href: "#",
      icon: <Settings className="w-4 h-4" />,
    },
    {
      label: "Terms & Policies",
      href: "#",
      icon: <FileText className="w-4 h-4" />,
      external: true,
    },
  ]

  // Always fetch current user from server on mount to avoid stale cache
  useEffect(() => {
    fetch('/api/signin')
      .then(res => res.json())
      .then(user => {
        setData({ name: user.userName, role: user.rol, avatar: defaultProfile.avatar });
      })
      .catch(err => console.error('Error fetching user data:', err));
  }, []);

  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="relative overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
        <div className="relative px-6 pt-12 pb-6">
          <div className="flex items-center gap-4 mb-8">
            <div className="relative shrink-0">
              <Image
                src={data.avatar}
                alt={data.name}
                width={72}
                height={72}
                className="rounded-full ring-4 ring-white dark:ring-zinc-900 object-cover"
              />
              <div className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-zinc-900" />
            </div>

            {/* Profile Info */}
            <div className="flex-1">
              <h3 className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">{data.name}</h3>
              <p className="text-zinc-600 dark:text-zinc-400">{data.role}</p>
            </div>
          </div>
          <div className="h-px bg-zinc-200 dark:bg-zinc-800 my-6" />
          <div className="space-y-2">
            {menuItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="flex items-center justify-between p-2 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 rounded-lg transition-colors duration-200"
              >
                <div className="flex items-center gap-2">
                  {item.icon}
                  <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{item.label}</span>
                </div>
                <div className="flex items-center">
                  {item.value && (
                    <span className="text-sm text-zinc-500 dark:text-zinc-400 mr-2">
                      {item.value}
                    </span>
                  )}
                  {item.external && <MoveUpRight className="w-4 h-4" />}
                </div>
              </Link>
            ))}

            <button
              type="button"
              onClick={handleLogout}
              className="w-full flex items-center justify-between p-2 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 rounded-lg transition-colors duration-200"
            >
              <div className="flex items-center gap-2">
                <LogOut className="w-4 h-4" />
                <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  Logout
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
