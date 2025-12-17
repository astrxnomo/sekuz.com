import { cn } from "@/lib/utils"

export const Logo = ({ className }: { className?: string }) => {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <svg
        viewBox="0 0 314 268"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-auto"
      >
        <path
          d="M121.6 85v95l149.578 88 .022-90-76.2-44.1L271.2 90V0z"
          className="fill-primary"
        />
        <path
          d="M1216 880H428l.22-877.28h787.43z"
          style={{ strokeWidth: 0.1 }}
          transform="matrix(.1 0 0 -.1 0 268)"
          className="fill-primary"
        />
        <path
          d="m1214.92 2682.11-787.597-400v-850l787.997 400z"
          style={{ strokeWidth: 1 }}
          transform="matrix(.1 0 0 -.1 0 268)"
          className="fill-primary"
        />
      </svg>
      <span className="text-foreground text-lg font-semibold tracking-tight">
        Sekuz
      </span>
    </div>
  )
}

export const LogoIcon = ({ className }: { className?: string }) => {
  return (
    <svg
      viewBox="0 0 314 268"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("size-6", className)}
    >
      <path
        d="M121.6 85v95l149.578 88 .022-90-76.2-44.1L271.2 90V0z"
        className="fill-primary"
      />
      <path
        d="M1216 880H428l.22-877.28h787.43z"
        style={{ strokeWidth: 0.1 }}
        transform="matrix(.1 0 0 -.1 0 268)"
        className="fill-primary"
      />
      <path
        d="m1214.92 2682.11-787.597-400v-850l787.997 400z"
        style={{ strokeWidth: 1 }}
        transform="matrix(.1 0 0 -.1 0 268)"
        className="fill-primary"
      />
    </svg>
  )
}

export const LogoStroke = ({ className }: { className?: string }) => {
  return (
    <svg
      viewBox="0 0 314 268"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("size-7", className)}
    >
      <path
        d="M121.6 85v95l149.578 88 .022-90-76.2-44.1L271.2 90V0z"
        fill="none"
        className="stroke-primary"
        strokeWidth={2}
      />
      <path
        d="M1216 880H428l.22-877.28h787.43z"
        transform="matrix(.1 0 0 -.1 0 268)"
        fill="none"
        className="stroke-primary"
        strokeWidth={2}
      />
      <path
        d="m1214.92 2682.11-787.597-400v-850l787.997 400z"
        transform="matrix(.1 0 0 -.1 0 268)"
        fill="none"
        className="stroke-primary"
        strokeWidth={2}
      />
    </svg>
  )
}
