interface BuidlSoapBody {
	rfcEmisor: string;
	rfcReceptor: string;
	total: string;
	uuid: string;
}

export const buildSoapBody = ({ rfcEmisor, rfcReceptor, total, uuid }: BuidlSoapBody) => {
	return `
<soapenv:Envelope
  xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
  xmlns:tem="http://tempuri.org/">
  <soapenv:Header/>
  <soapenv:Body>
    <tem:Consulta>
      <tem:expresionImpresa>
        <![CDATA[
          ?re=${rfcEmisor}&rr=${rfcReceptor}&tt=${total}&id=${uuid}
        ]]>
      </tem:expresionImpresa>
    </tem:Consulta>
  </soapenv:Body>
</soapenv:Envelope>
`;
};
