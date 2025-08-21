import Link from "../links/link";

export const Launcher = () => {
  return (
    <a
      href={Link.download}
  download
  className="px-3 py-1 rounded-md transition-colors text-blue-950 hover:text-white hover:bg-blue-500/20"
>
  Download Banana Evolution
</a>
  )
}

export default Launcher;
