import aboutIntro from './about-intro'
import aboutText from './about-text'
import appDownload from './app-download'
import authForm from './auth-form'
import brandCarousel from './brand-carousel'
import cartView from './cart-view'
import categoryGrid from './category-grid'
import checkoutForm from './checkout-form'
import compareTable from './compare-table'
import contactCta from './contact-cta'
import contactDetails from './contact-details'
import discountCarousel from './discount-carousel'
import faqTabs from './faq-tabs'
import heroSlider from './hero-slider'
import newsletter from './newsletter'
import pageHeader from './page-header'
import postArticle from './post-article'
import postGrid from './post-grid'
import postShowcase from './post-showcase'
import productCarousel from './product-carousel'
import productDetail from './product-detail'
import productGrid from './product-grid'
import productInfo from './product-info'
import productTabs from './product-tabs'
import promoBanners from './promo-banners'
import richText from './rich-text'
import servicesStrip from './services-strip'
import shopListing from './shop-listing'
import siteFooter from './site-footer'
import siteHeader from './site-header'
import specialSale from './special-sale'
import wishlistGrid from './wishlist-grid'
import stockNotify from './stock-notify'
import storyStrip from './story-strip'

/** Every block this template offers to the builder, in palette order. */
export const blocks = [
  // header & footer
  siteHeader,
  siteFooter,
  // hero & media
  storyStrip,
  heroSlider,
  pageHeader,
  // commerce: merchandising
  discountCarousel,
  categoryGrid,
  productGrid,
  productTabs,
  productCarousel,
  specialSale,
  brandCarousel,
  // commerce: store pages
  shopListing,
  productDetail,
  productInfo,
  cartView,
  checkoutForm,
  wishlistGrid,
  compareTable,
  authForm,
  // content
  servicesStrip,
  postShowcase,
  postGrid,
  postArticle,
  faqTabs,
  aboutIntro,
  aboutText,
  contactDetails,
  richText,
  // calls to action
  promoBanners,
  appDownload,
  stockNotify,
  contactCta,
  newsletter,
]
