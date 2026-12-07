import aboutIntro from './about-intro'
import aboutText from './about-text'
import authForm from './auth-form'
import brandStrip from './brand-strip'
import cartView from './cart-view'
import categoryShowcase from './category-showcase'
import categoryStrip from './category-strip'
import checkoutForm from './checkout-form'
import compareTable from './compare-table'
import contactCta from './contact-cta'
import contactDetails from './contact-details'
import dealPanel from './deal-panel'
import faqTabs from './faq-tabs'
import heroSplit from './hero-split'
import newsletter from './newsletter'
import pageHeader from './page-header'
import postArticle from './post-article'
import postGrid from './post-grid'
import postShowcase from './post-showcase'
import productDetail from './product-detail'
import productGrid from './product-grid'
import productInfo from './product-info'
import productPanel from './product-panel'
import promoBanners from './promo-banners'
import richText from './rich-text'
import servicesSection from './services-section'
import servicesStrip from './services-strip'
import shopListing from './shop-listing'
import siteFooter from './site-footer'
import siteHeader from './site-header'
import stockNotify from './stock-notify'
import testimonials from './testimonials'
import wishlistGrid from './wishlist-grid'

/** Every block this template offers to the builder, in palette order. */
export const blocks = [
  // header & footer
  siteHeader,
  siteFooter,
  // hero
  heroSplit,
  pageHeader,
  // commerce: merchandising
  categoryStrip,
  dealPanel,
  productPanel,
  categoryShowcase,
  brandStrip,
  productGrid,
  // commerce: store pages
  shopListing,
  productDetail,
  productInfo,
  cartView,
  checkoutForm,
  wishlistGrid,
  compareTable,
  authForm,
  // social & content
  servicesSection,
  servicesStrip,
  postShowcase,
  postGrid,
  postArticle,
  testimonials,
  faqTabs,
  aboutIntro,
  aboutText,
  contactDetails,
  richText,
  // calls to action
  promoBanners,
  stockNotify,
  contactCta,
  newsletter,
]
