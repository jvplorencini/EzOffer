package com.ezoffer.api_rest.model;

import java.text.DecimalFormat;
import java.nio.charset.StandardCharsets;

public class PixPayloadGenerator {

    // -----------------------------------------------------
    // Gera o CRC16 padrão EMVco (Pix)
    // -----------------------------------------------------
    private static String gerarCRC16(String payload) {
        int polinomio = 0x1021;
        int resultado = 0xFFFF;

        byte[] bytes = payload.getBytes(StandardCharsets.UTF_8);

        for (byte b : bytes) {
            resultado ^= (b & 0xFF) << 8;
            for (int i = 0; i < 8; i++) {
                if ((resultado & 0x8000) != 0) {
                    resultado = (resultado << 1) ^ polinomio;
                } else {
                    resultado <<= 1;
                }
                resultado &= 0xFFFF;
            }
        }

        return String.format("%04X", resultado);
    }

    // -----------------------------------------------------
    // Gera o Payload Pix no formato EMV
    // -----------------------------------------------------
    public static String gerarPayloadPix(
            String chavePix,
            String nomeRecebedor,
            String cidade,
            double valor,
            String txId
    ) {

        DecimalFormat df = new DecimalFormat("0.00");
        String valorFormatado = df.format(valor).replace(",", ".");

        // ------------------------------
        // Merchant Account Info (ID 26)
        // ------------------------------
        String gui = "0014br.gov.bcb.pix";
        String chaveField = "01" + String.format("%02d", chavePix.length()) + chavePix;

        String conta = gui + chaveField;

        String merchantAccountField =
                "26" +
                String.format("%02d", conta.length()) +
                conta;

        // ------------------------------
        // Montagem parcial
        // ------------------------------
        String payload =
                "000201" +
                merchantAccountField +
                "52040000" +
                "5303986" +
                "54" + String.format("%02d", valorFormatado.length()) + valorFormatado +
                "5802BR" +
                "59" + String.format("%02d", nomeRecebedor.length()) + nomeRecebedor +
                "60" + String.format("%02d", cidade.length()) + cidade +
                "62" + String.format("%02d", (4 + txId.length())) +
                "05" + String.format("%02d", txId.length()) + txId +
                "6304";

        // ------------------------------
        // Calcula CRC
        // ------------------------------
        String crc = gerarCRC16(payload);
        return payload + crc;
    }
}
