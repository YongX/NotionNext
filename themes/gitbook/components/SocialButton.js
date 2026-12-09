import QrCode from '@/components/QrCode'
import { siteConfig } from '@/lib/config'
import { handleEmailClick } from '@/lib/plugins/mailEncrypt'
import { useRef, useState } from 'react'

const SOCIAL_LINKS = [
  ['CONTACT_GITHUB', 'GitHub', 'fab fa-github'],
  ['CONTACT_ORCID', 'ORCID', 'fab fa-orcid'],
  ['CONTACT_CSDN', 'CSDN', 'fab fa-csdn'],
  ['CONTACT_JUEJIN', '稀土掘金', 'fab fa-juejin'],
  ['CONTACT_TWITTER', 'Twitter', 'fab fa-twitter'],
  ['CONTACT_TELEGRAM', 'Telegram', 'fab fa-telegram'],
  ['CONTACT_LINKEDIN', 'LinkedIn', 'fab fa-linkedin'],
  ['CONTACT_WEIBO', '微博', 'fab fa-weibo'],
  ['CONTACT_INSTAGRAM', 'Instagram', 'fab fa-instagram'],
  ['CONTACT_BILIBILI', '哔哩哔哩', 'fab fa-bilibili'],
  ['CONTACT_YOUTUBE', 'YouTube', 'fab fa-youtube']
]

/** 保留已配置的联系方式，邮箱仍在用户点击时解密。 */
export default function SocialButton() {
  const email = siteConfig('CONTACT_EMAIL')
  const wechat = siteConfig('CONTACT_WEHCHAT_PUBLIC')
  const emailIcon = useRef(null)
  const [qrCodeShow, setQrCodeShow] = useState(false)

  return (
    <div className='gitbook-social-links' aria-label='联系与订阅'>
      {email && (
        <a
          ref={emailIcon}
          role='link'
          tabIndex={0}
          aria-label='邮件联系'
          title='邮件联系'
          onClick={e => handleEmailClick(e, emailIcon, email)}
          onKeyDown={e => {
            if (e.key === 'Enter') {
              e.preventDefault()
              e.currentTarget.click()
            }
          }}>
          <i className='far fa-envelope' aria-hidden='true' />
          <span>联系</span>
        </a>
      )}
      {siteConfig('ENABLE_RSS') && (
        <a href='/rss/feed.xml' target='_blank' rel='noreferrer' title='RSS 订阅'>
          <i className='fas fa-rss' aria-hidden='true' />
          <span>订阅</span>
        </a>
      )}
      {SOCIAL_LINKS.map(([key, label, icon]) => {
        const href = siteConfig(key)
        return href ? (
          <a key={key} href={href} target='_blank' rel='noreferrer' title={label} aria-label={label}>
            <i className={icon} aria-hidden='true' />
          </a>
        ) : null
      })}
      {[
        ['CONTACT_XIAOHONGSHU', '小红书', '/svg/xiaohongshu.svg'],
        ['CONTACT_ZHISHIXINGQIU', '知识星球', '/svg/zhishixingqiu.svg']
      ].map(([key, label, src]) => {
        const href = siteConfig(key)
        return href ? (
          <a key={key} href={href} target='_blank' rel='noreferrer' title={label} aria-label={label}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt='' width={18} height={18} />
          </a>
        ) : null
      })}
      {wechat && (
        <div
          className='gitbook-wechat'
          onMouseEnter={() => {
            if (window.matchMedia('(hover: hover)').matches) setQrCodeShow(true)
          }}
          onMouseLeave={() => setQrCodeShow(false)}>
          <button
            type='button'
            aria-label='微信公众号二维码'
            aria-expanded={qrCodeShow}
            onClick={() => setQrCodeShow(value => !value)}
            onKeyDown={e => { if (e.key === 'Escape') setQrCodeShow(false) }}
            onBlur={() => setQrCodeShow(false)}>
            <i className='fab fa-weixin' aria-hidden='true' />
          </button>
          {qrCodeShow && (
            <div className='gitbook-wechat-code'>
              <QrCode value={wechat} />
            </div>
          )}
        </div>
      )}
    </div>
  )
}
