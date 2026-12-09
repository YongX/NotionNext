import { BeiAnGongAn } from '@/components/BeiAnGongAn'
import { siteConfig } from '@/lib/config'
import SocialButton from './SocialButton'
/** 目录底部的站点署名、联系方式和访问统计。 */
const Footer = () => {
  const d = new Date()
  const currentYear = d.getFullYear()
  const since = siteConfig('SINCE')
  const copyrightDate =
    parseInt(since) < currentYear ? since + '-' + currentYear : currentYear

  return (
    <footer className='gitbook-footer'>
      <div className='gitbook-footer-identity'>
        <a href={siteConfig('LINK')} className='gitbook-footer-author'>
          {siteConfig('AUTHOR')}
        </a>
        <span className='gitbook-footer-copyright'>© {copyrightDate}</span>
      </div>

      <SocialButton />

      <div className='gitbook-footer-stats' aria-label='站点访问统计'>
        <span className='hidden busuanzi_container_site_pv'>
          <i className='fas fa-eye' aria-hidden='true' />
          <span className='busuanzi_value_site_pv' />
          <span>次阅读</span>
        </span>
        <span className='hidden busuanzi_container_site_uv'>
          <i className='fas fa-user' aria-hidden='true' />
          <span className='busuanzi_value_site_uv' />
          <span>位访客</span>
        </span>
      </div>

      {siteConfig('BEI_AN') && (
        <div className='gitbook-footer-registration'>
          <a href={siteConfig('BEI_AN_LINK')}>
            {siteConfig('BEI_AN')}
          </a>
          <BeiAnGongAn />
        </div>
      )}
    </footer>
  )
}

export default Footer
