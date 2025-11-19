import React from 'react';
import Logo from '../../assets/img/ic_logo.svg'
import Toggle from '../../assets/img/ic_toggle.svg'

const Nav = () => {
    return (
        <div className='Nav_wrap'>
            <div className="logo">
                <img src={Logo} alt="Logo" />
            </div>
            <div className="menus">
                <div className="toggle_menu">
                    기능
                    <div className="ic_toggle">
                        <img src={Toggle} alt="Toggle" />
                    </div>
                </div>
                <div className="toggle_menu">
                    솔루션
                    <div className="ic_toggle">
                        <img src={Toggle} alt="Toggle" />
                    </div>
                </div>
                <div className="menu">엔터프라이즈</div>
                <div className="toggle_menu">
                    리소스
                    <div className="ic_toggle"></div>
                </div>
                <div className="menu">요금</div>
            </div>
            <div className="auth_buttons">
                <div className="btn_login">로그인</div>
                <div className="talk_to_slack">영업 팀과 대화하기</div>
                <div className="btn_signup">시작하기</div>
            </div>
        </div>
    )
}

export default Nav
