export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
                <div className="h-3 w-3 rounded-full bg-white" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-white">
                AMAN SHOP
              </span>
            </div>
            <p className="text-gray-400 text-sm mb-6">
              Your Trusted Mobile Store. Experience the future of mobile technology with premium devices and unmatched service.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-6">Shop</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><a href="#" className="hover:text-blue-400 transition-colors">All Mobiles</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Flagship Phones</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Gaming Phones</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Accessories</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-6">Support</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Track Order</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Return Policy</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">FAQs</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-6">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-4">
              Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
            </p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="glass-dark border border-white/10 rounded-full px-4 py-2 text-sm w-full outline-none focus:border-blue-500 transition-colors"
              />
              <button className="bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded-full text-sm font-medium transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© 2026 Aman Shop. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
