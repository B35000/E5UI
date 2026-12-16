// Copyright (c) 2023 - Present, Bry Onyoni
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
//
// The above copyright notice and this permission notice shall be included in
// all copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE, TITLE AND NON-INFRINGEMENT. IN NO EVENT
// SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR
// OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
// FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS
// IN THE SOFTWARE.
import React, { Component } from 'react';
import ViewGroups from './../components/view_groups'
import Tags from './../components/tags';
// import Html5QrcodePlugin from '../externals/Html5QrcodePlugin'
import QrScanner from 'qr-scanner';

var bigInt = require("big-integer");

function bgN(number, power) {
  return bigInt((number+"e"+power)).toString();
}

function number_with_commas(x) {
    if(x == null) x = '';
    return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

class ScanQrPage extends Component {
    
    state = {
        selected: 0, received_data:'', page:'', is_scanning: false,
    };

    constructor(props) {
        super(props);

        // This binding is necessary to make `this` work in the callback.
        // this.onNewScanResult = this.onNewScanResult.bind(this);

        this.video_ref = React.createRef();
        this.qr_scanner = null;
    }

    set_page(page){
        this.setState({page: page})
    }



    componentDidMount() {
        this.initialize_scanner();
        
        setTimeout(() => {
            this.start_scanner()
        }, (2 * 1000));
    }

    componentWillUnmount() {
        this.destroy_scanner();
    }






    render(){
        // return(
        //     <div style={{padding:'15px 15px 0px 15px'}}>
        //         <Html5QrcodePlugin
        //                 fps={10}
        //                 qrbox={253}
        //                 disableFlip={false}
        //                 qrCodeSuccessCallback={this.onNewScanResult}/>

        //         <div style={{height:10}}/>
        //         {this.render_detail_item('4', {'text':this.state.received_data, 'textsize':'11px', 'font':this.props.app_state.font})}
        //         <div style={{height:10}}/>

        //         <div style={{'padding': '5px'}} onClick={()=>this.finish_scan()}>
        //             {this.render_detail_item('5',{'text':this.props.app_state.loc['1343']/* 'Finish Scan' */, 'action':''})}
        //         </div>
        //     </div>
        // )

        return(
            <div style={{'padding':'15px'}}>
                <div style={{height: 300, width:'100%','display': 'flex', 'align-items':'center','justify-content':'center', 'margin':'15px 0px 0px 0px', 'position': 'relative'}}>
                    <div style={{height: 300, width: 300, 'background-color':this.props.theme['view_group_card_item_background'], 'border-radius':'25px', 'display': 'flex', 'align-items':'center','justify-content':'center', 'z-index':'0', 'position': 'absolute', }}>
                        <div style={{'margin':'10px 20px 0px 0px'}}>
                            <img alt="" src={this.props.app_state.theme['letter']} style={{height:40 ,width:'auto'}} />
                            <p style={{'display': 'flex', 'align-items':'center','justify-content':'center', 'padding':'5px 0px 0px 4px', 'color': this.props.app_state.theme['primary_text_color'], 'font-size':'11px'}}></p>
                        </div>
                    </div>
                    <video
                        ref={this.video_ref}
                        style={{ width: 300, height: 300, objectFit: 'cover', 'border-radius': '25px', 'z-index':'3', 'position': 'absolute', }}
                        muted
                        playsInline
                    />
                    <style>
                        {`
                            .qr-scanning-frame::after {
                                content: '';
                                position: absolute;
                                top: 0;
                                left: 0;
                                width: 100%;
                                height: 2px;
                                background: #ffffff;
                                box-shadow: 0 0 10px #ffffff;
                                animation: qr-scan 2s ease-in-out infinite alternate;
                                will-change: transform;
                            }

                            @keyframes qr-scan {
                                from {
                                    transform: translateY(0);
                                }

                                to {
                                    transform: translateY(238px);
                                }
                            }
                        `}
                    </style>
                    {this.state.is_scanning && (
                        <div className="qr-scanning-frame" style={{'z-index':'5', 'position': 'absolute', width: '270px', height: '270px', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', border: '2px dashed rgba(255,255,255,0.8)', 'border-radius': '20px', 'pointer-events': 'none', overflow: 'hidden'}}/>                            
                    )}
                </div>
                <p style={{'margin':'5% 0% 0% 0%', 'text-align': 'center', 'color':this.props.theme['primary_text_color']}}>{this.props.app_state.loc['1344a']/* 'Scan Qr-Code' */}</p>
            </div>
        )
    }

    // onNewScanResult(decodedText, decodedResult) {
    //     // Handle the result here.
    //     this.setState({received_data: decodedText})
    // }

    initialize_scanner = () => {
        this.qr_scanner = new QrScanner(
            this.video_ref.current,

            (result) => {
                // QR code successfully detected
                const decoded_text = result.data;

                this.setState({
                    result: decoded_text,
                    is_scanning: false
                });

                this.finish_scan(decoded_text)
            },

            {
                preferredCamera: 'environment',
                maxScansPerSecond: 10,

                highlightScanRegion: true,
                highlightCodeOutline: true,

                onDecodeError: (error) => {
                    // No QR code detected yet.
                }
            }
        );

    };

    start_scanner = async () => {

        if (!this.qr_scanner) return;

        try {

            await this.qr_scanner.start();

            this.setState({
                is_scanning: true,
                error: null,
                result: null
            });

        } catch (error) {

            this.setState({
                error: error.message,
                is_scanning: false
            });

        }
    };

    stop_scanner = async () => {

        if (!this.qr_scanner) return;

        this.qr_scanner.stop();

        this.setState({
            is_scanning: false
        });
    };

    destroy_scanner = () => {

        if (this.qr_scanner) {
            this.qr_scanner.destroy();
            this.qr_scanner = null;
        }

    };






    finish_scan(decoded_text){
        this.qr_scanner.stop();
        this.props.finish_scan(decoded_text, this.state.page)
    }


    /* renders the specific element in the post or detail object */
    render_detail_item(item_id, object_data){
        return(
            <div>
                <ViewGroups token_name_thumbnail_directory={this.props.app_state?.token_name_thumbnail_directory} e5s={this.props.app_state?.e5s} graph_type={this.props.app_state.graph_type} font={this.props.app_state.font} item_id={item_id} object_data={object_data} theme={this.props.theme} width={this.props.app_state.width} />
            </div>
        )

    }

}




export default ScanQrPage;