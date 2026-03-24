export function Footer() {
  const year = new Date().getFullYear();
  
  return (
    <footer className="py-8 border-t border-border/40 bg-background/80 backdrop-blur-sm relative z-10">
      <div className="container max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-muted-foreground text-sm font-medium">
          © {year} Sachin Bani. All rights reserved.
        </p>
        <div className="flex items-center gap-6 text-sm text-muted-foreground">
          <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  )
}
