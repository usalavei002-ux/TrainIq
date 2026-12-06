import {
    Body,
    Container,
    Head,
    Heading,
    Hr,
    Html,
    Img,
    Link,
    Preview,
    Section,
    Tailwind,
    Text,
  } from 'react-email';
  import tailwindConfig from '@/tailwind.config';

  
  interface VerifyEmailProps {
    verificationCode?: string;
  }
  
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL
  console.log(`${baseUrl}/static/logo.png`)

  export default function VerifyEmail({
    verificationCode,
  }: VerifyEmailProps) {
    return (
      <Html>
        <Head />
        <Tailwind config={tailwindConfig}>
          <Body className="bg-white font-aws text-[#212121]">
            <Preview>Email Verification</Preview>
            <Container className="p-5 mx-auto bg-[#eee]">
              <Section className="bg-white">
                <Section className="bg-[#252f3d] flex py-5 items-center justify-center">
                  <Img
                    src="https://marketplace.canva.com/EAFxdcos7WU/1/0/1600w/canva-dark-blue-and-brown-illustrative-fitness-gym-logo-oqe3ybeEcQQ.jpg"
                    width="75"
                    height="45"
                    alt="FA's Logo"
                  />
                </Section>
                <Section className="py-[25px] px-[35px]">
                  <Heading className="text-[#333] text-[20px] font-bold mb-[15px] text-center">
                      Verify your email address
                  </Heading>
                  <Text className="text-[#333] text-[14px] leading-[24px] mt-6 mb-[14px] mx-0">
                    Thanks for updating your email address. We want to make sure it's really you.
                    Please enter the following verification code in the app to confirm your new email address.

                    If you didn't request this change, you can ignore this message. Your email address will remain unchanged.
                  </Text>
                    <Section className="text-center">
                      <Text className="text-[#333] font-bold text-[14px] mb-2">
                          Verification code
                      </Text>

                      <Section className="bg-[#f3f4f6] rounded-lg py-3 px-6">
                          <Text className="text-[#333] text-[36px] font-bold m-0 tracking-[8px]">
                              {verificationCode}
                          </Text>
                      </Section>

                      <Text className="text-[#333] text-[14px] mt-3">
                          This code is valid for 10 minutes
                      </Text>
                    </Section>
                </Section>
                <Hr />
                <Section className="py-[25px] px-[35px]">
                  <Text className="text-[#333] text-[14px] m-0">
                    FA will never email you and ask you to
                    disclose or verify your password, credit card, or banking
                    account number.
                  </Text>
                </Section>
              </Section>
              <Text className="text-[#333] text-[12px] my-[24px] mx-0 px-5 py-0">
                This message was produced and distributed by FA,
                Inc., 410 Terry Ave. North, Seattle, WA 98109. © 2022, FA, Inc.. All rights reserved. FA is a registered trademark
                of{' '}
                <Link
                  href="https://fitnessapp.com"
                  target="_blank"
                  className="text-[#2754C5] underline text-[14px]"
                >
                  fitnessapp.com
                </Link>
                , Inc. View our{' '}
                <Link
                  href="https://fitnessapp.com"
                  target="_blank"
                  className="text-[#2754C5] underline text-[14px]"
                >
                  privacy policy
                </Link>
                .
              </Text>
            </Container>
          </Body>
        </Tailwind>
      </Html>
    );
  }
  
  VerifyEmail.PreviewProps = {
    verificationCode: '596853',
  } satisfies VerifyEmailProps;